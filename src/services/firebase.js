import {initializeApp} from 'firebase/app'
import {getAuth,GoogleAuthProvider,signInWithPopup,signOut} from 'firebase/auth'
import {initializeFirestore,persistentLocalCache,persistentMultipleTabManager} from 'firebase/firestore'
import config from '../firebaseConfig'
const app=initializeApp(config)
export const auth=getAuth(app)
export const store=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})})
export const login=()=>signInWithPopup(auth,new GoogleAuthProvider()).catch(e=>alert('Login gagal: '+e.code))
export const logout=()=>signOut(auth)
