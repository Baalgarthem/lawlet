import { Variable } from '../domain/Entities';

export interface AutocompleteResult {
  variable: Variable;
  matchedField: 'title' | 'value';
  highlightIndex: number;
}

export class VariableEngine {
  /**
   * Resuelve variables vivas en formato {{var_id}} reemplazándolas por sus valores reales.
   */
  public static resolve(content: string, variables: Variable[]): string {
    let resolved = content;
    for (const variable of variables) {
      // Reemplazo de tokens {{var_id}} o {{title}}
      const tokenRegex = new RegExp(`{{\\s*(${variable.id}|${variable.title})\\s*}}`, 'gi');
      resolved = resolved.replace(tokenRegex, variable.value);
    }
    return resolved;
  }

  /**
   * Congela un documento resolviendo todas sus variables para generar un snapshot inmutable.
   */
  public static freezeSnapshot(content: string, variables: Variable[]): string {
    return this.resolve(content, variables);
  }

  /**
   * Busca variables coincidentes para el panel de autocompletado (máximo 5 resultados).
   */
  public static search(query: string, trigger: string, variables: Variable[]): Variable[] {
    const cleanQuery = query.toLowerCase().trim();
    
    return variables
      .filter((v) => {
        // Filtrar por trigger si corresponde
        if (trigger && v.trigger !== trigger) return false;
        if (!cleanQuery) return true;
        return v.title.toLowerCase().includes(cleanQuery) || v.value.toLowerCase().includes(cleanQuery);
      })
      .slice(0, 5);
  }
}
