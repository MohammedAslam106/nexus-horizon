import { Button } from "./ui/button";

interface EditBtnProps{
    
}

export default function EditBtn({}:EditBtnProps ){
    return(
        <Button className=" w-full bg-foreground text-background font-semibold hover:bg-foreground/50" variant={'destructive'}>
            Edit
        </Button>
    )
}