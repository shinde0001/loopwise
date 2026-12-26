fn main() {
    let seat: u32 = 0x0102_002A;
    let bytes = seat.to_le_bytes();
    println!("{:?}", bytes);
    println!("{}", u32::from_le_bytes(bytes) == seat);
    let pair: u16 = 258;
    println!("{:?}", pair.to_le_bytes());
}
