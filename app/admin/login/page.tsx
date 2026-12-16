import AdminLogin from '../../../components/admin/AdminLogin';export default function Login(){return <AdminLogin enabled={process.env.CMS_ENABLED==='true'}/>}
