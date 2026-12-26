mod timetable {
    pub fn first_crossing() -> String {
        String::from("06:10")
    }

    fn crew_call() -> String {
        String::from("05:40")
    }

    pub fn crew_note() -> String {
        format!("Crew on board at {}", crew_call())
    }
}

fn main() {
    println!("First ferry: {}", timetable::first_crossing());
    println!("{}", timetable::crew_note());
}
