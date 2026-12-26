use std::io;

fn group_fare(people: u32) -> u32 {
    let full = people * 450;
    if people >= 20 {
        full * 80 / 100
    } else if people >= 10 {
        full * 90 / 100
    } else {
        full
    }
}

fn check_group_fares() {
    assert_eq!(group_fare(9), 4050);
    assert_eq!(group_fare(10), 4050);
    assert_eq!(group_fare(19), 7695);
    assert_eq!(group_fare(20), 7200);
}

fn main() {
    check_group_fares();
    let people: u32 = read_line().parse().unwrap();
    println!("{} people: {} cents", people, group_fare(people));
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn nine_pay_full_fare() {
        assert_eq!(group_fare(9), 4050);
    }

    #[test]
    fn ten_get_ten_percent_off() {
        assert_eq!(group_fare(10), 4050);
    }

    #[test]
    fn twenty_get_twenty_percent_off() {
        assert_eq!(group_fare(20), 7200);
    }
}
