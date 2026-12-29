const CAPACITY: u32 = 100;

struct Record {
    port: &'static str,
    day: &'static str,
    windy: bool,
    booked: u32,
    boarded: u32,
}

fn to_example(record: &Record) -> (Vec<f64>, u8) {
    let weekend = record.day == "Sat" || record.day == "Sun";
    let x = vec![
        record.booked as f64 / 100.0,
        if record.windy { 1.0 } else { 0.0 },
        if weekend { 1.0 } else { 0.0 },
    ];
    let y = u8::from(record.boarded >= CAPACITY);
    (x, y)
}

fn main() {
    let records = [
        Record { port: "North Pier", day: "Sat", windy: false, booked: 72, boarded: 100 },
        Record { port: "Ash Bay", day: "Mon", windy: false, booked: 35, boarded: 41 },
        Record { port: "Old Mill", day: "Fri", windy: true, booked: 58, boarded: 76 },
        Record { port: "Stonehaven", day: "Sun", windy: false, booked: 81, boarded: 100 },
        Record { port: "Reed Point", day: "Tue", windy: false, booked: 20, boarded: 25 },
        Record { port: "Ash Bay", day: "Sat", windy: true, booked: 64, boarded: 93 },
    ];
    for record in &records {
        let (x, y) = to_example(record);
        println!("{:<10} x = {:?}  y = {}", record.port, x, y);
    }
    let (first_x, _) = to_example(&records[0]);
    println!("features per example: {}", first_x.len());
}
