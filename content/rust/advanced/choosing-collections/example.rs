use std::collections::{BTreeMap, HashMap, HashSet, VecDeque};

fn main() {
    let mut bookings: Vec<u32> = vec![1042, 7, 305];
    bookings.push(99);

    let cancelled: HashSet<u32> = HashSet::from([7, 99]);
    let active: Vec<&u32> = bookings.iter().filter(|b| !cancelled.contains(b)).collect();
    println!("active: {:?}", active);

    let mut waiting: VecDeque<&str> = VecDeque::new();
    waiting.push_back("Pim");
    waiting.push_back("Halla");
    println!("boards first: {:?}", waiting.pop_front());

    let mut seats: HashMap<&str, u32> = HashMap::new();
    seats.insert("Heron", 120);
    seats.insert("Swan", 80);
    println!("Swan has {:?} seats", seats.get("Swan"));

    let mut timetable: BTreeMap<u32, &str> = BTreeMap::new();
    timetable.insert(900, "Wren");
    timetable.insert(600, "Heron");
    println!("first departure: {:?}", timetable.iter().next());
}
