class ApiError extends Error{
    constructor(
        statusCode,
        message="something went wrong",
        errors=[],
        statck=""
    )
    {
       supper(message)
       this.statusCode = statusCode
       this.data = null
       this.message = message
       this.success = false
       this.errors = errors
       if(statck)
       {
        this.stack = statck
       }
       else{
        this.captureStacakTrace(this,this.constractor)
       }
    }
}
export{ApiError}