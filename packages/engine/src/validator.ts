import type { EngineState, ActionLogEntry } from './types';

export function validateAction(state: EngineState, action: ActionLogEntry): boolean {
  if (state.gameOver) return false;

  switch (action.action) {
    case 'START_RUN':
      return state.actionLog.length === 0;

    case 'SELECT_NODE': {
      const nodeId = action.params['nodeId'] as string | undefined;
      if (!nodeId) return false;

      const targetNode = state.map.nodes.find((n) => n.id === nodeId);
      if (!targetNode) return false;

      if (state.currentNodeId === null) {
        return state.map.startNodeIds.includes(nodeId);
      }

      const currentNode = state.map.nodes.find((n) => n.id === state.currentNodeId);
      if (!currentNode) return false;

      return currentNode.connections.includes(nodeId);
    }

    case 'START_COMBAT':
      return state.combat === null && state.currentNodeId !== null;

    case 'PLAY_CARD': {
      if (!state.combat) return false;

      const cardIndex = action.params['cardIndex'] as number | undefined;
      if (cardIndex === undefined || cardIndex < 0) return false;
      if (cardIndex >= state.combat.hand.length) return false;

      const card = state.combat.hand[cardIndex];
      if (!card) return false;

      return card.cost <= state.player.energy;
    }

    case 'END_TURN':
      return state.combat !== null;

    case 'SELECT_CARD_REWARD': {
      if (state.combat !== null) return false;
      const cardId = action.params['cardId'] as string | undefined;
      return cardId !== undefined && cardId !== null;
    }

    case 'SKIP_CARD_REWARD':
      return state.combat === null;

    case 'BUY_ITEM': {
      if (state.currentNodeId === null) return false;
      const currentNode = state.map.nodes.find((n) => n.id === state.currentNodeId);
      if (!currentNode || currentNode.type !== 'shop') return false;

      const cost = action.params['cost'] as number | undefined;
      if (cost === undefined) return true;
      return state.player.gold >= cost;
    }

    case 'REST_HEAL': {
      if (state.currentNodeId === null) return false;
      const currentNode = state.map.nodes.find((n) => n.id === state.currentNodeId);
      return currentNode !== undefined && currentNode.type === 'rest';
    }

    case 'REST_UPGRADE': {
      if (state.currentNodeId === null) return false;
      const currentNode = state.map.nodes.find((n) => n.id === state.currentNodeId);
      if (!currentNode || currentNode.type !== 'rest') return false;

      const cardId = action.params['cardId'] as string | undefined;
      if (!cardId) return false;

      return state.deck.some((c) => c.id === cardId && !c.upgraded);
    }

    case 'SELECT_EVENT_CHOICE': {
      if (state.currentNodeId === null) return false;
      const currentNode = state.map.nodes.find((n) => n.id === state.currentNodeId);
      if (!currentNode || currentNode.type !== 'event') return false;

      const choiceIndex = action.params['choiceIndex'] as number | undefined;
      return choiceIndex !== undefined && choiceIndex >= 0;
    }

    default:
      return false;
  }
}
