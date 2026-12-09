import Seletor from '@/components/Seletor/Seletro'
import TextoInput from '@/components/TextoInput/TextoInput'
import ListaTarefas from '@/components/ListaTarefas/ListaTarefas'

export default function InputPage() {
    return (
        <>
            <h2>Input</h2>
            <TextoInput />
            <Seletor />
            <ListaTarefas />
        </>
    )
}