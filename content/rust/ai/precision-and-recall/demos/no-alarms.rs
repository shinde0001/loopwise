fn precision(right_alarms: u32, alarms: u32) -> Option<f64> {
    if alarms == 0 {
        None
    } else {
        Some(right_alarms as f64 / alarms as f64)
    }
}

fn show(right_alarms: u32, alarms: u32) {
    match precision(right_alarms, alarms) {
        Some(p) => println!("precision: {:.2}", p),
        None => println!("precision: no alarms, so there is no answer"),
    }
}

fn main() {
    show(3, 4);
    show(0, 5);
    show(0, 0);
    println!("and without the check: {}", 0.0 / 0.0_f64);
}
