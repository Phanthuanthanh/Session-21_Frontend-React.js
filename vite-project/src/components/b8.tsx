import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function B8() {
  return (
    <div style={{ maxWidth: 400, margin: '32px auto' }}>
      <h1 style={{ textAlign: 'center', fontWeight: 700, marginBottom: 32 }}>Đăng ký tài khoản</h1>
      <Form>
        <Row className="mb-3">
          <Col>
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" placeholder="Nhập email" />
          </Col>
          <Col>
            <Form.Label>Mật khẩu</Form.Label>
            <Form.Control type="password" placeholder="Nhập mật khẩu" />
          </Col>
        </Row>
        <Form.Group className="mb-3">
          <Form.Label>Họ và tên</Form.Label>
          <Form.Control type="text" placeholder="Ví dụ: Nguyễn Văn A" />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Địa chỉ</Form.Label>
          <Form.Control type="text" placeholder="Ví dụ: Thanh Xuân, Hà Nội" />
        </Form.Group>
        <Row className="mb-4">
          <Col>
            <Form.Label>Thành phố</Form.Label>
            <Form.Select>
              <option>Hà Nội</option>
              <option>Hồ Chí Minh</option>
              <option>Đà Nẵng</option>
            </Form.Select>
          </Col>
          <Col>
            <Form.Label>Quận</Form.Label>
            <Form.Select>
              <option>Thanh Xuân</option>
              <option>Cầu Giấy</option>
              <option>Hoàn Kiếm</option>
            </Form.Select>
          </Col>
          <Col>
            <Form.Label>Mã bưu điện</Form.Label>
            <Form.Control type="text" />
          </Col>
        </Row>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <Button type="submit" style={{ minWidth: 300, fontSize: 20 }} variant="primary">Submit</Button>
        </div>
      </Form>
    </div>
  );
}

export default B8;