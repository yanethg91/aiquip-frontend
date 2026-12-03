const fs = require('fs');
const path = require('path');

const baseDir = 'D:/Trabajo/Aicros/aiquip/aiquip-frontend/src/app/feature/components/exploitation/tarifa-horaria';

const rules = [
  { name: 'LaborCostRule', kebab: 'labor-cost-rule' },
  { name: 'SocialChargeRule', kebab: 'social-charge-rule' },
  { name: 'TaxRule', kebab: 'tax-rule' },
  { name: 'RepairRule', kebab: 'repair-rule' },
  { name: 'FuelCostRule', kebab: 'fuel-cost-rule' },
  { name: 'OilCostRule', kebab: 'oil-cost-rule' },
  { name: 'GreaseCostRule', kebab: 'grease-cost-rule' },
  { name: 'DepreciationRule', kebab: 'depreciation-rule' },
  { name: 'CapitalCostRule', kebab: 'capital-cost-rule' },
  { name: 'ProfitRule', kebab: 'profit-rule' },
];

for (const rule of rules) {
  const dir = `${baseDir}/${rule.kebab}`;
  
  // Fix service - add IServeData import and fix export
  let servicePath = `${dir}/${rule.kebab}.service.ts`;
  let service = fs.readFileSync(servicePath, 'utf8');
  
  // Add IServeData import after interface import
  service = service.replace(
    /import \{ I\w+ \} from '\.\/interface\/.*';/,
    (match) => match + "\nimport { IServeData } from '@shared/components/data-grid/component/interface';"
  );
  
  // Fix: change default import to named import in list.component.ts
  let listComponentPath = `${dir}/list/list.component.ts`;
  let listComponent = fs.readFileSync(listComponentPath, 'utf8');
  
  // Fix default import to named import
  listComponent = listComponent.replace(
    new RegExp(`import ${rule.name}Service from '@feature/components/exploitation/tarifa-horaria/${rule.kebab}/${rule.kebab}.service';`),
    `import { ${rule.name}Service } from '@feature/components/exploitation/tarifa-horaria/${rule.kebab}/${rule.kebab}.service';`
  );
  
  fs.writeFileSync(servicePath, service);
  fs.writeFileSync(listComponentPath, listComponent);
  
  // Fix create.module.ts - add MatDividerModule
  let createModulePath = `${dir}/create/create.module.ts`;
  if (fs.existsSync(createModulePath)) {
    let createModule = fs.readFileSync(createModulePath, 'utf8');
    if (!createModule.includes('MatDividerModule')) {
      createModule = createModule.replace(
        /import \{ MatSelectModule \} from '@angular\/material\/select';/,
        `import { MatSelectModule } from '@angular/material/select';\nimport { MatDividerModule } from '@angular/material/divider';`
      );
      createModule = createModule.replace(
        /MatDialogModule,\n    MatSelectModule,\n/,
        'MatDialogModule,\n    MatSelectModule,\n    MatDividerModule,\n'
      );
    }
    fs.writeFileSync(createModulePath, createModule);
  }
  
  console.log(`Fixed ${rule.name}`);
}

console.log('All fixes applied!');