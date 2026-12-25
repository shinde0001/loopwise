fn main() {
    let mut board = String::from("Swan");
    let first = &mut board;
    let second = &mut board;
    first.push_str(" 09:00");
    second.push_str(" (late)");
    println!("{}", board);
}
