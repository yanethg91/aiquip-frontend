import { gql } from 'apollo-angular';

/**
 * RF-BAL-04/07/08/09/10/14: indicadores del balance anual en una sola
 * operación GraphQL (nombres de campos verificados contra el schema del
 * backend: BalanceModel1Totals, BalanceModel2Projection,
 * BalanceValidationsResult y MechanizationConsolidated).
 */
export const GET_BALANCE_INDICATORS = gql`
  query balanceIndicators($year: String!) {
    balanceModel1Totals(year: $year) {
      year
      entidad
      avisos
      edadesEquipo {
        rango
        cantidad
      }
      edadesMotor {
        rango
        cantidad
      }
      filas {
        marcaModelo
        inventarioTotal
        activo
        paralizado
        bajas
        mbBase
        aRepararPlan
        ampliacion
        reposicion
        necesarioPlan
        sobrantes
        valorInventarioBase
        valorInventarioPlan
      }
      total {
        marcaModelo
        inventarioTotal
        activo
        paralizado
        bajas
        mbBase
        aRepararPlan
        ampliacion
        reposicion
        necesarioPlan
        sobrantes
        valorInventarioBase
        valorInventarioPlan
      }
    }
    balanceModel2Projection(year: $year) {
      year
      entidad
      avisos
      filas {
        numero
        indicador
        um
        base
        plan
        diferencia
        relacionPct
        formula
      }
      totalMaquinasBasicas
      maquinasBasicasCalculadas
      disponibilidadTecnicaPct
      gradoMecanizacionPct
      valorMecanizado
    }
    balanceCrossValidations(year: $year) {
      year
      entidad
      allOk
      validaciones {
        codigo
        descripcion
        modelo1
        modelo2
        ok
        detalle
      }
    }
    mechanizationConsolidated(year: $year) {
      year
      uebs {
        entityCode
        totalActividades
        totalUTMecanizada
        totalUTManual
        totalUT
        gradoMecanizacionPct
        valorMecanizadoTotal
      }
      total {
        entityCode
        totalActividades
        totalUTMecanizada
        totalUTManual
        totalUT
        gradoMecanizacionPct
        valorMecanizadoTotal
      }
    }
  }
`;
