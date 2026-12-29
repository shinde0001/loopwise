use std::io::Read;

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let usual = 4;
    let mut strange_weeks = 0;
    let mut alarm = 0;
    let mut weeks = 0;
    for word in text.split_whitespace() {
        let not_sure: u32 = word.parse().unwrap();
        weeks += 1;
        if not_sure > 2 * usual {
            strange_weeks += 1;
        }
        if strange_weeks == 2 && alarm == 0 {
            alarm = weeks;
        }
    }
    if alarm > 0 {
        println!("alarm in week {}", alarm);
    } else {
        println!("no alarm in {} weeks", weeks);
    }
}
