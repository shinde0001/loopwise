fn main() {
    let mut board = String::from("Swan");
    mark_late(&mut board);
    println!("{}", board);
}

fn mark_late(text: &mut String) {
    text.push_str(" (late)");
}
