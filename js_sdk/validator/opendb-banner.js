// 表单校验规则由 schema2code 生成，不建议直接修改校验规则，而建议通过 schema2code 生成, 详情: https://uniapp.dcloud.net.cn/uniCloud/schema


const validator = {
  "bannerfile": {
    "rules": [
      {
        "required": true
      },
      {
        "format": "file"
      }
    ],
    "title": "图片文件",
    "label": "图片文件"
  },
  "jump_type": {
    "rules": [
      {
        "format": "string"
      },
      {
        "range": [
          {
            "value": "H5网页",
            "text": "H5网页"
          },
          {
            "value": "小程序内部页面",
            "text": "小程序内部页面"
          },
          {
            "value": "其它小程序",
            "text": "其它小程序"
          },
          {
            "value": "图片",
            "text": "图片"
          }
        ]
      }
    ],
    "title": "跳转类型",
    "defaultValue": "网页",
    "label": "跳转类型"
  },
  "open_url": {
    "rules": [
      {
        "format": "string"
      }
    ],
    "title": "点击目标地址",
    "label": "点击目标地址"
  },
  "appid": {
    "rules": [
      {
        "format": "string"
      }
    ],
    "title": "跳转目标小程序appid",
    "label": "跳转目标小程序appid"
  },
  "title": {
    "rules": [
      {
        "format": "string"
      },
      {
        "maxLength": 20
      }
    ],
    "title": "标题",
    "label": "标题"
  },
  "sort": {
    "rules": [
      {
        "format": "int"
      }
    ],
    "title": "排序",
    "label": "排序"
  },
  "status": {
    "rules": [
      {
        "format": "bool"
      }
    ],
    "title": "生效状态",
    "defaultValue": true,
    "label": "生效状态"
  },
  "description": {
    "rules": [
      {
        "format": "string"
      }
    ],
    "title": "备注",
    "label": "备注"
  }
}

const enumConverter = {
  "jump_type_valuetotext": {
    "H5网页": "H5网页",
    "小程序内部页面": "小程序内部页面",
    "其它小程序": "其它小程序",
    "图片": "图片"
  }
}

function filterToWhere(filter, command) {
  let where = {}
  for (let field in filter) {
    let { type, value } = filter[field]
    switch (type) {
      case "search":
        if (typeof value === 'string' && value.length) {
          where[field] = new RegExp(value)
        }
        break;
      case "select":
        if (value.length) {
          let selectValue = []
          for (let s of value) {
            selectValue.push(command.eq(s))
          }
          where[field] = command.or(selectValue)
        }
        break;
      case "range":
        if (value.length) {
          let gt = value[0]
          let lt = value[1]
          where[field] = command.and([command.gte(gt), command.lte(lt)])
        }
        break;
      case "date":
        if (value.length) {
          let [s, e] = value
          let startDate = new Date(s)
          let endDate = new Date(e)
          where[field] = command.and([command.gte(startDate), command.lte(endDate)])
        }
        break;
      case "timestamp":
        if (value.length) {
          let [startDate, endDate] = value
          where[field] = command.and([command.gte(startDate), command.lte(endDate)])
        }
        break;
    }
  }
  return where
}

export { validator, enumConverter, filterToWhere }
