// file: main.rs
mod timetable;

fn main() {
    println!("First ferry: {}", timetable::first_crossing());
}
// file: timetable.rs
pub fn first_crossing() -> String {
    String::from("06:10")
}
