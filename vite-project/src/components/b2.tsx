import Form from 'react-bootstrap/Form';

function InputGroup() {
  return (
    <Form style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <Form.Group>
        <Form.Control size="lg" type="text" placeholder="Input cỡ lớn" />
      </Form.Group>
      <Form.Group>
        <Form.Control type="text" placeholder="Input cỡ trung bình" />
      </Form.Group>
      <Form.Group>
        <Form.Control size="sm" type="text" placeholder="Input cỡ bé" />
      </Form.Group>
    </Form>
  );
}

export default InputGroup;