use std::collections::BTreeMap;
use std::collections::HashSet;

fn main() {
    let calls = vec!["Old Mill", "Ash Bay", "Old Mill", "Reed Point", "Ash Bay"];
    let mut visited = HashSet::new();
    for port in &calls {
        visited.insert(*port);
    }
    println!("{} calls, {} ports", calls.len(), visited.len());
    let mut timetable = BTreeMap::new();
    timetable.insert(915, "Swan");
    timetable.insert(540, "Heron");
    timetable.insert(720, "Wren");
    for (time, ferry) in &timetable {
        println!("{} {}", time, ferry);
    }
}
