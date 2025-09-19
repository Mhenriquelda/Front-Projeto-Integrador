import './Form.css'; // Reutilizando também!

const PartnerRegister = () => {
    return (
        <div className="form-card" style={{maxWidth: '700px'}}>
            <h2 className="form-title" style={{textAlign: 'left'}}>Cadastro de Parceiro Entregador</h2>
            <form>
                <div className="input-group">
                    <label>Nome completo</label>
                    <input type="text" placeholder="Seu nome completo" />
                </div>
                {/* ... outros campos como CPF, Telefone, Email, Senha ... */}
                <div className="input-group">
                    <label>Tipo de veículo</label>
                    <input type="text" placeholder="moto, carro, bike..." />
                </div>
                 <div className="input-group">
                    <label>Placa do veículo (se aplicável)</label>
                    <input type="text" placeholder="ABC-1023" />
                </div>
                <div className="input-group">
                    <label>CNH (se motorizado)</label>
                    <input type="text" placeholder="número ou anexo" />
                </div>
                <button type="submit" className="button-submit button-yellow">
                    Cadastrar entregador
                </button>
            </form>
        </div>
    );
}

export default PartnerRegister;