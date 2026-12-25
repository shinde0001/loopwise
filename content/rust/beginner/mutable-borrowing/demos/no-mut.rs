fn main() {
    let board = String::from("Old Mill 10:30");
    mark_late(&mut board);
    println!("{}", board);
}

fn mark_late(text: &mut String) {
    text.push_str(" (late)");
}
