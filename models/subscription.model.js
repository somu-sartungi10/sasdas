import mongoose from "mongoose"
const subscriptionSchema = new mongoose.Schema({
    name:{
        type: String,
        required: [true,'Subscription name is required'],
        trime : true,
        minLength: 2,
        maxLength: 100,
    },
    price:{
        type: Number,
        required: [true, 'Subscription price is required'],
        min: [0,'Price must be greater than 0'],
    },
    currency: {
        type: String,
        enum:['USD', 'EUR', 'GBP'],
        default:'USD'
    },
    category :{
        type : String,
        enum : ['sports', 'news', 'entertainment', 'lifestyle', 'tech','finance'],
        required : true,
    },
    paymentMethod:{
        type:String,
        required: true,
        trim: true,
    },
    status:{
        type: String,
        enum:['active','cancelled','expired'],
        default: 'active',
    },
    starDate: {
        type: Date,
        required: true,
        validate:{
            validator:(value)=>value <= new Date(),
            message: 'Start date must be in the past',
        }
    },
    renewalDate:{
        type:Date,
        required:true,
        validate:{
            validator:function (value) {
                return value > this.startDate;
            },
              message: 'Renewal date must be after the start date',
        }
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index:true
    }
},{timestamps:true});


//Auto-calculate renewal date if missing

subscriptionSchema.pre('save',function(next){
    if(!this.renewalDate){
        const renewalPeriods = {
            daily:1,
            weekly:7,
            montly:30,
            yearly:365,
        };
        this.renewalDate = new Date(this.starDate);
        this.renewalDate.setDate(this.renewalDate.getDate()+ renewalPeriods[this.frequency]);

    }

    if(this.renewalDate < new Date()){
        this.status = 'expired';
    }

    next()
})