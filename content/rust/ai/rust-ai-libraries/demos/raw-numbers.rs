fn main() {
    let weights: [f32; 2] = [2.0, 6.0];
    let mut bytes: Vec<u8> = Vec::new();
    for w in weights {
        bytes.extend_from_slice(&w.to_le_bytes());
    }
    println!("{} bytes: {:?}", bytes.len(), bytes);

    let mut back = Vec::new();
    for chunk in bytes.chunks(4) {
        back.push(f32::from_le_bytes([chunk[0], chunk[1], chunk[2], chunk[3]]));
    }
    println!("back: {:?}", back);
}
