const Seneca = require('seneca')

Seneca({ legacy: false })
  .test()
  .use('@seneca/entity')
  .use('@seneca/env', {
    // debug: true,
    file: [__dirname + '/local-env.js;?'],
    var: {
      BUD_CLIENTID: String,
      $BUD_CLIENTSECRET: String,
    },
  })
  .use('@seneca/provider', {
    provider: {
      bud: {
        keys: {
          clientid: { value: '$BUD_CLIENTID' },
          clientsecret: { value: '$BUD_CLIENTSECRET' },
        },
      },
    },
  })
  .use('../')
  .ready(async function () {
    const seneca = this

    console.log(await seneca.post('sys:provider,provider:bud,get:info'))

    // A Bud sandbox customer. Set both in the environment, never in this file.
    const customerid = process.env.BUD_CUSTOMERID
    const customersecret = process.env.BUD_CUSTOMERSECRET

    const aclist = await seneca.entity('provider/bud/account').list$({
      customerid,
      customersecret,
    })
    console.dir(aclist,{depth:null})

    let ac0 = aclist[0]
    
    const txlist0 = await seneca.entity('provider/bud/transaction').list$({
      customerid,
      customersecret,      
    })
    console.dir(txlist0.slice(0,3),{depth:null})
    
    
  })
