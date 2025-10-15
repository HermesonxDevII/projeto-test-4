import arraySort from "array-sort";

export function useSearchItems(search, results, tableData, initTable, searchableKeys) {
  tableData.value.splice(0, tableData.value.length, ...initTable.value);
  if (search.value !== "") {
    for (let j = 0; j < tableData.value.length; j++) {
      if (searchingFunc(tableData.value[j], search.value, searchableKeys)) {
        results.push(tableData.value[j]);
      }
    }
    tableData.value.splice(0, tableData.value.length, ...results);
  }
}

/* export function useSort(sort, tableData) {
  console.log(sort)
  const reverse: boolean = sort.order === "asc";
  if (sort.label) {
    arraySort(tableData.value, sort.label, { reverse });
  }
} */

function isBrazilianDate(value: any): boolean {
  return typeof value === 'string' && /^\d{2}\/\d{2}\/\d{4}$/.test(value);
}

function parseDateBR(dateString: string): Date {
  const [day, month, year] = dateString.split('/');
  return new Date(`${year}-${month}-${day}T00:00:00`);
}

export function useSort(sort, tableData) {
  const reverse: boolean = sort.order === "desc";
  if (!sort.label || !tableData.value.length) return;

  const firstValue = tableData.value[0][sort.label];

  // Verifica se o campo é uma data brasileira
  if (isBrazilianDate(firstValue)) {
    arraySort(
      tableData.value,
      (a: Record<string, any>, b: Record<string, any>) => {
        const dateA = parseDateBR(a[sort.label]);
        const dateB = parseDateBR(b[sort.label]);
        return dateA.getTime() - dateB.getTime();
      },
      { reverse }
    );
  } else {
    // Ordenação normal por string ou número
    arraySort(tableData.value, sort.label, { reverse });
  }
}


function searchingFunc(obj: any, value: string, searchableKeys: any = []) {
  for (let key in obj) {
    if (!Number.isInteger(obj[key])) {
      let objKey = ""
      let property = getPropertyfromObjParams(searchableKeys, key);
      let hasProp = hasOwnProp(obj, key);
      if (typeof obj[key] === "object" && property && hasProp) {
        objKey = obj[key][property];
      } else {
        if (!(typeof obj[key] === "object")) {
          if (searchableKeys.includes(key))
            objKey = obj[key];
        }
      }
      if (objKey.toLowerCase().indexOf(value.toLowerCase()) != -1) {
        return true;
      }
    }
  }
  return false;
};

function hasOwnProp(object, prop) {
  return Object.prototype.hasOwnProperty.call(object, prop)
}

function getPropertyfromObjParams(arr, index) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].includes(".")) {
      let property = arr[i].split(".");
      let key = (property.length) - 1;
      if (property[0] == index)
        return property[key];
    }
  }
  return false;
}

/* function searchingFunc(obj: any, value: string){
  for (let key in obj) {
    if (!Number.isInteger(obj[key]) && !(typeof obj[key] === "object")) {
      if (obj[key].toLowerCase().indexOf(value.toLowerCase()) != -1) {
        return true;
      }
    }
  }
  return false;
}; */