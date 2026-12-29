fn main() {
    let booked = [70.0, 74.0, 77.0, 71.0, 82.0, 85.0, 73.0, 90.0];
    let y = [0, 0, 1, 0, 0, 1, 0, 1];
    let threshold = 80.0;
    let mut alarms = 0;
    let mut full = 0;
    let mut both = 0;
    for i in 0..booked.len() {
        let alarm = booked[i] > threshold;
        if alarm {
            alarms += 1;
        }
        if y[i] == 1 {
            full += 1;
        }
        if alarm && y[i] == 1 {
            both += 1;
        }
    }
    println!("precision {} of {}", both, alarms);
    println!("recall    {} of {}", both, full);
}
