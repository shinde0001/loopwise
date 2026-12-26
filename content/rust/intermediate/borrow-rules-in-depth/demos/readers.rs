fn main() {
    let timetable = vec!["08:15 Ash Bay", "09:40 Old Mill"];
    let board = &timetable;
    let website = &timetable;
    let printer = &timetable;
    println!("{} {} {}", board.len(), website[0], printer[1]);
}
