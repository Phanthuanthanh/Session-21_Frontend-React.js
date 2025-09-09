import Alert from 'react-bootstrap/Alert';
function B5() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <Alert variant="success" dismissible>
        Thêm tài khoản thành công.
      </Alert>
      <Alert variant="danger" dismissible>
        Thêm mới tài khoản thất bại.
      </Alert>
      <Alert variant="warning" dismissible>
        Tên không được để trống.
      </Alert>
    </div>
  );
}

export default B5;