fn main() {
    let mut y = [0u8; 20];
    y[7] = 1;
    let mut right_alarms = 0;
    let mut full = 0;
    for label in y {
        let alarm = true;
        if alarm && label == 1 {
            right_alarms += 1;
        }
        full += label as u32;
    }
    println!(
        "recall {:.2}, precision {:.2}",
        right_alarms as f64 / full as f64,
        right_alarms as f64 / y.len() as f64
    );
}
