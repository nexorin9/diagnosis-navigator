import { useMemo, useRef, useEffect } from 'react';
import * as d3 from 'd3';
import { Case, Option } from '../types/case';

/**
 * 决策树可视化组件
 * 使用 D3.js 显示决策树结构，高亮当前路径
 */
interface DecisionTreeVisualProps {
  caseData: Case;
  currentNodeId: string;
  pathHistory: string[];
  onNodeClick?: (nodeId: string) => void;
  width?: number;
  height?: number;
}

// 决策树节点大小
const NODE_WIDTH = 200;
const NODE_HEIGHT = 140;
const LEVEL_HEIGHT = 180;
const NODE_GAP = 60;

/**
 * 将决策树节点转换为树形结构数据
 */
function buildTreeData(caseData: Case): {
  root: any;
  nodes: Map<string, any>;
} {
  const nodes = new Map<string, any>();

  // 遍历所有节点，构建树结构
  const traverse = (nodeId: string, parentId: string | null, optionId: string | null = null): any => {
    const node = caseData.nodes[nodeId];
    if (!node) return null;

    // 获取该节点的选项
    const nodeOptions: { optionId: string; target: string }[] = [];
    if (node.options) {
      node.options.forEach((opt: Option) => {
        nodeOptions.push({ optionId: opt.id, target: opt.nextNodeId });
      });
    }

    const treeNode: any = {
      id: nodeId,
      data: node,
      children: nodeOptions.map((opt) => traverse(opt.target, nodeId, opt.optionId)),
      parentId,
      optionId,
    };

    nodes.set(nodeId, treeNode);
    return treeNode;
  };

  const root = traverse(caseData.rootNodeId, null);

  return { root, nodes };
}

/**
 * 计算树的布局
 */
function calculateTreeLayout(root: any) {
  if (!root) return [];

  const nodes: any[] = [];

  // 计算每层的节点数
  const levels = new Map<number, number>();
  const traverseDepth = (node: any, depth: number) => {
    levels.set(depth, (levels.get(depth) || 0) + 1);
    node.depth = depth;
    node.children?.forEach((child: any) => traverseDepth(child, depth + 1));
  };
  traverseDepth(root, 0);

  const maxChildren = Math.max(...Array.from(levels.values()));

  // 计算根节点的 x 位置（居中）
  const totalWidth = maxChildren * (NODE_WIDTH + NODE_GAP);

  // 计算每个节点的位置
  const traversePosition = (node: any, level: number, startX: number, endX: number) => {
    const childCount = node.children?.length || 0;

    if (childCount > 0) {
      const chunkSize = (endX - startX) / childCount;

      node.children.forEach((child: any) => {
        traversePosition(child, level + 1, startX, startX + chunkSize);
        startX += chunkSize;
      });
    } else {
      // 叶节点居中
      const nodeX = (startX + endX) / 2;
      node.x = nodeX;
    }

    node.y = level * LEVEL_HEIGHT;
    node.level = level;

    nodes.push(node);
  };

  traversePosition(root, 0, 0, totalWidth);

  return nodes;
}

/**
 * 获取节点颜色
 */
function getNodeColor(nodeId: string, currentId: string, visited: Set<string>, type: string): string {
  if (nodeId === currentId) return '#3b82f6'; // 蓝色 - 当前节点
  if (visited.has(nodeId)) return '#10b981'; // 绿色 - 已访问节点
  if (type === 'ending') return '#8b5cf6'; // 紫色 - 结局节点
  return '#9ca3af'; // 灰色 - 未访问节点
}

/**
 * 获取节点边框颜色
 */
function getNodeBorderColor(nodeId: string, currentId: string, visited: Set<string>): string {
  if (nodeId === currentId) return '#2563eb'; // 深蓝色边框
  if (visited.has(nodeId)) return '#059669'; // 深绿色边框
  return '#d1d5db'; // 浅灰色边框
}

/**
 * 检查边是否在路径上
 */
function isEdgeOnPath(sourceId: string, targetId: string, pathHistory: string[]): boolean {
  for (let i = 0; i < pathHistory.length - 1; i++) {
    if (pathHistory[i] === sourceId && pathHistory[i + 1] === targetId) {
      return true;
    }
  }
  return false;
}

function DecisionTreeVisual({
  caseData,
  currentNodeId,
  pathHistory,
  onNodeClick,
  width = 800,
  height = 500,
}: DecisionTreeVisualProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // 计算树数据和布局 - 只在 caseData 变化时重新计算
  const { root, nodes: nodeMap } = useMemo(() => buildTreeData(caseData), [caseData]);

  const layoutNodes = useMemo(() => {
    if (!root) return [];
    return calculateTreeLayout(root);
  }, [root]);

  const visitedNodes = useMemo(() => {
    return new Set(pathHistory);
  }, [pathHistory]);

  // 渲染决策树
  useEffect(() => {
    if (!svgRef.current || !root) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    // 创建容器 group
    const container = svg.append('g').attr('transform', `translate(${width / 2}, 50)`);

    // 创建渐变defs
    const defs = svg.append('defs');

    // 创建节点背景渐变
    const nodeGradient = defs
      .append('linearGradient')
      .attr('id', 'nodeGradient')
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '0%')
      .attr('y2', '100%');
    nodeGradient.append('stop').attr('offset', '0%').attr('stop-color', '#ffffff');
    nodeGradient.append('stop').attr('offset', '100%').attr('stop-color', '#f8fafc');

    // 绘制边
    const edgesGroup = container.append('g').attr('class', 'edges');

    layoutNodes.forEach((node: any) => {
      if (node.parentId) {
        const parent = nodeMap.get(node.parentId);
        if (parent) {
          const isOnPath = isEdgeOnPath(node.parentId, node.id, pathHistory);
          const edgeColor = isOnPath ? '#10b981' : '#d1d5db';
          const edgeWidth = isOnPath ? 3 : 1.5;

          // 绘制贝塞尔曲线
          const sourceY = parent.y + NODE_HEIGHT / 2;
          const targetY = node.y - NODE_HEIGHT / 2;
          const controlPointY = (sourceY + targetY) / 2;

          const pathData = `
            M ${parent.x} ${sourceY}
            C ${parent.x} ${controlPointY} ${node.x} ${controlPointY} ${node.x} ${targetY}
          `;

          edgesGroup
            .append('path')
            .attr('d', pathData)
            .attr('stroke', edgeColor)
            .attr('stroke-width', edgeWidth)
            .attr('fill', 'none')
            .attr('opacity', 0.6);
        }
      }
    });

    // 绘制节点
    const nodesGroup = container.append('g').attr('class', 'nodes');

    layoutNodes.forEach((node: any) => {
      const isCurrent = node.id === currentNodeId;
      const isVisited = visitedNodes.has(node.id);
      const nodeType = node.data?.type || 'decision';
      const nodeColor = getNodeColor(node.id, currentNodeId, visitedNodes, nodeType);
      const nodeBorderColor = getNodeBorderColor(node.id, currentNodeId, visitedNodes);

      // 节点 group
      const nodeGroup = nodesGroup
        .append('g')
        .attr('transform', `translate(${node.x}, ${node.y})`)
        .attr('cursor', onNodeClick ? 'pointer' : 'default');

      if (onNodeClick) {
        nodeGroup.on('click', () => onNodeClick(node.id));
      }

      // 节点背景（圆角矩形）
      nodeGroup
        .append('rect')
        .attr('x', -NODE_WIDTH / 2)
        .attr('y', 0)
        .attr('width', NODE_WIDTH)
        .attr('height', NODE_HEIGHT)
        .attr('rx', 12)
        .attr('ry', 12)
        .attr('fill', 'url(#nodeGradient)')
        .attr('stroke', nodeBorderColor)
        .attr('stroke-width', isCurrent ? 3 : 2);

      // 节点内容
      const contentGroup = nodeGroup.append('g').attr('transform', `translate(0, 16)`);

      // 节点类型图标
      const iconY = 10;
      if (nodeType === 'ending') {
        contentGroup
          .append('circle')
          .attr('cx', 0)
          .attr('cy', iconY)
          .attr('r', 16)
          .attr('fill', nodeColor)
          .attr('opacity', 0.1);
        contentGroup
          .append('svg')
          .attr('x', -12)
          .attr('y', iconY - 12)
          .attr('width', 24)
          .attr('height', 24)
          .append('path')
          .attr('d', 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z')
          .attr('fill', nodeColor)
          .attr('class', 'text-white');
      } else {
        contentGroup
          .append('circle')
          .attr('cx', 0)
          .attr('cy', iconY)
          .attr('r', 14)
          .attr('fill', nodeColor)
          .attr('opacity', 0.1);
        contentGroup
          .append('svg')
          .attr('x', -10)
          .attr('y', iconY - 10)
          .attr('width', 20)
          .attr('height', 20)
          .append('path')
          .attr('d', 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z')
          .attr('fill', nodeColor)
          .attr('class', 'text-white');
      }

      // 节点 ID（简化显示）
      contentGroup
        .append('text')
        .attr('text-anchor', 'middle')
        .attr('y', 60)
        .attr('font-size', '14px')
        .attr('font-weight', '600')
        .attr('fill', node.id === currentNodeId ? '#1e40af' : '#374151')
        .text(node.id);

      // 节点类型标签
      contentGroup
        .append('text')
        .attr('text-anchor', 'middle')
        .attr('y', 80)
        .attr('font-size', '11px')
        .attr('fill', '#6b7280')
        .text(nodeType === 'decision' ? '决策点' : '结局');

      // 当前节点高亮标记
      if (isCurrent) {
        nodeGroup
          .append('circle')
          .attr('cx', 0)
          .attr('cy', -NODE_HEIGHT / 2 - 20)
          .attr('r', 12)
          .attr('fill', '#3b82f6')
          .attr('opacity', 0.9);

        nodeGroup
          .append('text')
          .attr('text-anchor', 'middle')
          .attr('y', -NODE_HEIGHT / 2 - 16)
          .attr('font-size', '12px')
          .attr('fill', '#ffffff')
          .text('当前');
      }

      // 已访问节点检查标记
      if (isVisited && !isCurrent) {
        nodeGroup
          .append('svg')
          .attr('x', NODE_WIDTH / 2 - 20)
          .attr('y', -NODE_HEIGHT / 2 + 4)
          .attr('width', 16)
          .attr('height', 16)
          .append('path')
          .attr('d', 'M5 13l4 4L19 7')
          .attr('stroke', '#10b981')
          .attr('stroke-width', 3)
          .attr('fill', 'none');
      }
    });

    // 添加图例
    const legendGroup = svg.append('g').attr('transform', `translate(20, ${height - 60})`);

    const legendItems = [
      { color: '#3b82f6', label: '当前节点' },
      { color: '#10b981', label: '已访问节点' },
      { color: '#8b5cf6', label: '结局节点' },
      { color: '#9ca3af', label: '未访问节点' },
    ];

    let legendX = 0;
    legendItems.forEach((item) => {
      const group = legendGroup.append('g').attr('transform', `translate(${legendX}, 0)`);

      group
        .append('rect')
        .attr('x', 0)
        .attr('y', 0)
        .attr('width', 16)
        .attr('height', 16)
        .attr('rx', 4)
        .attr('fill', item.color)
        .attr('opacity', 0.3);

      group
        .append('text')
        .attr('x', 22)
        .attr('y', 12)
        .attr('font-size', '12px')
        .attr('fill', '#6b7280')
        .text(item.label);

      legendX += 120;
    });

    // 添加缩放功能
    const zoom = d3.zoom().scaleExtent([0.5, 2]).on('zoom', (event: any) => {
      container.attr('transform', event.transform);
    });

    svg.call(zoom as any);

  }, [root, layoutNodes, currentNodeId, pathHistory, caseData, width, height, onNodeClick]);

  return (
    <div
      ref={containerRef}
      className="decision-tree-visual relative bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
      style={{ width: '100%', height: '100%', minHeight: '400px' }}
    >
      <div className="absolute top-4 left-4 right-4 z-10">
        <h3 className="text-lg font-semibold text-gray-900">决策树可视化</h3>
        <p className="text-sm text-gray-500">拖拽缩放查看完整决策树 | 点击节点查看详情</p>
      </div>
      <svg
        ref={svgRef}
        width={width}
        height={height}
        className="block cursor-move"
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}

export default DecisionTreeVisual;
