fn main() {
    let board = String::from("Swan");
    let board = mark_late(board);
    println!("{}", board);
}

fn mark_late(mut text: String) -> String {
    text.push_str(" (late)");
    text
}
