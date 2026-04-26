export function Submit(props){

    props.onValidationChange(true)

    return(
        <>
        <h2>Confirm Details</h2>
        <div className="form-step">
            <dl style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '10px' }}>
        <dt style={{ fontWeight: 'bold' }}>First Name:</dt>
        <dd style={{ margin: 0 }}>{props.firstName || 'Not provided'}</dd>

        <dt style={{ fontWeight: 'bold' }}>Last Name:</dt>
        <dd style={{ margin: 0 }}>{props.lastName || 'Not provided'}</dd>

        <dt style={{ fontWeight: 'bold' }}>Date of Birth:</dt>
        <dd style={{ margin: 0 }}>{props.dob || 'Not provided'}</dd>

        <dt style={{ fontWeight: 'bold' }}>Email:</dt>
        <dd style={{ margin: 0 }}>{props.email || 'Not provided'}</dd>
      </dl>
        </div>
        </>
    )
}