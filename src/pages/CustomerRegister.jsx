import './Form.css';

const PartnerRegister = () => {
    return (
        <div className="form-card" style={{maxWidth: '700px'}}> 
            <h2 className="form-title">Cadastro de Parceiro Entregador</h2>
            <form>
                <div className="input-group">
                    <label htmlFor="fullName">Nome completo</label>
                    <input id="fullName" type="text" placeholder="Seu nome completo" />
                </div>
                <div className="input-group">
                    <label htmlFor="cpf">CPF</label>
                    <input id="cpf" type="text" placeholder="000.000.000-00" />
                </div>
                <div className="input-group">
                    <label htmlFor="phone">Telefone</label>
                    <input id="phone" type="text" placeholder="(00) 00000-0000" />
                </div>
                <div className="input-group">
                    <label htmlFor="email">E-mail</label>
                    <input id="email" type="email" placeholder="email@exemplo.com" />
                </div>
                <div className="input-group">
                    <label htmlFor="confirmEmail">Confirmar e-mail</label>
                    <input id="confirmEmail" type="email" placeholder="repita seu e-mail" />
                </div>
                <div className="input-group">
                    <label htmlFor="password">Senha</label>
                    <input id="password" type="password" placeholder="min. 8 caracteres" />
                </div>
                 <div className="input-group">
                    <label htmlFor="confirmPassword">Confirmar senha</label>
                    <input id="confirmPassword" type="password" placeholder="repita sua senha" />
                </div>
                <div className="input-group">
                    <label htmlFor="vehicleType">Tipo de veículo</label>
                    <input id="vehicleType" type="text" placeholder="moto, carro, bike..." />
                </div>
                 <div className="input-group">
                    <label htmlFor="licensePlate">Placa do veículo (se aplicável)</label>
                    <input id="licensePlate" type="text" placeholder="ABC-1023" />
                </div>
                <div className="input-group">
                    <label htmlFor="cnh">CNH (se motorizado)</label>
                    <input id="cnh" type="text" placeholder="número ou anexo" />
                </div>
                <button type="submit" className="button-submit button-yellow">
                    Cadastrar entregador
                </button>
            </form>
        </div>
    );
}

export default PartnerRegister;