use std::collections::BTreeMap;

fn main() {
    let mut timetable = BTreeMap::new();
    timetable.insert(540, "Heron");
    timetable.insert(720, "Wren");
    timetable.insert(915, "Swan");
    timetable.insert(1100, "Heron");
    for (time, ferry) in timetable.range(700..1000) {
        println!("{} {}", time, ferry);
    }
    println!("{:?}", timetable.range(1000..).next());
    println!("{:?}", timetable.first_key_value());
}
