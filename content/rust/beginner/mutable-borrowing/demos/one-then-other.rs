fn main() {
    let mut board = String::from("Swan");
    let first = &mut board;
    first.push_str(" 09:00");
    let second = &mut board;
    second.push_str(" (late)");
    println!("{}", board);
}
