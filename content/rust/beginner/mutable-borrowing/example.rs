fn main() {
    let mut board = String::from("Old Mill 10:30");
    let mut late_count = 0;
    mark_late(&mut board, &mut late_count);
    println!("{}", board);
    println!("Late ferries: {}", late_count);
}

fn mark_late(text: &mut String, count: &mut u32) {
    text.push_str(" (late)");
    *count += 1;
}
