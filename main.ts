f=require('fs')
i=f.globSync('/input/*')[0]
f.writeFileSync(`/output/${i.slice(7,-2)}out`,(''+f.readFileSync(i)).replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))