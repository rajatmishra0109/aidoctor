import jasonwebtoken from 'jsonwebtoken';

export const authenticateToken = (req, res, next) => {    
    const authHeader  = req.header('Authorization');
    const token= authHeader && authHeader.split(' ')[1];
    if(!token){
        return res.status(401).json({message: "No token, authorization denied"});
    }
    try{
        const decoded= jasonwebtoken.verify(token, process.env.jwtSecret);
        req.user= decoded;
        next();
    } catch (error) {
        res.status(401).json({message: "Token is not valid"});
    }   
}