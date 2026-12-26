#[derive(Clone)]
struct Timetable {
    ferry: String,
    stops: Vec<String>,
}

fn main() {
    let summer = Timetable { ferry: String::from("Swan"), stops: vec![String::from("Ash Bay"), String::from("Old Mill")] };
    let mut winter = summer.clone();
    winter.stops.pop();
    println!("{}: {} stops in summer", summer.ferry, summer.stops.len());
    println!("{}: {} stops in winter", winter.ferry, winter.stops.len());
}
