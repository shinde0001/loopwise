fn main() {
    let right_alarms = 2;
    let false_alarms = 3;
    let missed = 0;
    let alarms = right_alarms + false_alarms;
    let full = right_alarms + missed;
    println!("alarms that were right: {} of {} = {:.2}", right_alarms, alarms, right_alarms as f64 / alarms as f64);
    println!("full sailings that were found: {} of {} = {:.2}", right_alarms, full, right_alarms as f64 / full as f64);
}
