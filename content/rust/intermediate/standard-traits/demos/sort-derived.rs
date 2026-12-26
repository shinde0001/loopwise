#[derive(Debug, PartialEq, Eq, PartialOrd, Ord)]
struct Departure {
    hour: u32,
    minute: u32,
    ferry: String,
}

fn main() {
    let mut list = vec![
        Departure { hour: 14, minute: 5, ferry: String::from("Swan") },
        Departure { hour: 9, minute: 30, ferry: String::from("Heron") },
        Departure { hour: 9, minute: 30, ferry: String::from("Egret") },
        Departure { hour: 9, minute: 5, ferry: String::from("Wren") },
    ];
    list.sort();
    for d in &list {
        println!("{}:{:02} {}", d.hour, d.minute, d.ferry);
    }
}
