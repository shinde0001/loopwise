fn main() {
    let mut board = String::from("Ash Bay 09:00");
    mark_late(&mut board);
    println!("{}", board);
}

fn mark_late(text: &mut String) {
    text.push_str(" (late)");
}
