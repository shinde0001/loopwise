fn main() {
    let mut board = String::from("Swan");
    let writer = &mut board;
    println!("Now: {}", board);
    writer.push_str(" (late)");
}
