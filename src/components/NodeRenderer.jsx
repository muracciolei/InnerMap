import NodeQuestion from './NodeQuestion.jsx'
import ReflectionNode from './ReflectionNode.jsx'
import ConceptMap from './ConceptMap.jsx'
import InputNode from './InputNode.jsx'

export default function NodeRenderer({ node, lang, onOptionSelect, onReflectionContinue, onConceptSelect, onInputSubmit, onCrisis }) {
  if (!node) return null

  switch (node.type) {
    case 'node_question':
      return <NodeQuestion node={node} onSelect={onOptionSelect} />

    case 'reflection':
      return <ReflectionNode node={node} lang={lang} onContinue={onReflectionContinue} />

    case 'concept_map':
      return <ConceptMap node={node} lang={lang} onSelect={onConceptSelect} />

    case 'input_node':
      return <InputNode node={node} onSubmit={onInputSubmit} onCrisis={onCrisis} />

    default:
      return (
        <div className="text-text-muted text-sm text-center py-8 font-mono">
          Unknown node type: {node.type}
        </div>
      )
  }
}
