use std::io::Read;

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let usual = 4;
    let mut in_a_row = 0;
    let mut alarm = 0;
    let mut weeks = 0;
    for word in text.split_whitespace() {
        let not_sure: u32 = word.parse().unwrap();
        weeks += 1;
        in_a_row = if not_sure > 2 * usual { in_a_row + 1 } else { 0 };
        if in_a_row == 2 && alarm == 0 {
            alarm = weeks;
        }
    }
    if alarm > 0 {
        println!("alarm in week {}", alarm);
    } else {
        println!("no alarm in {} weeks", weeks);
    }
}
