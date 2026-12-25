fn main() {
    let board = String::from("Ash Bay 09:00");
    mark_late(&board);
    println!("{}", board);
}

fn mark_late(text: &String) {
    text.push_str(" (late)");
}
