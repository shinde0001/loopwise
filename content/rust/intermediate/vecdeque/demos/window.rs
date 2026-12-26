use std::collections::VecDeque;

fn main() {
    let mut last: VecDeque<u32> = VecDeque::new();
    for minutes in vec![5, 12, 0, 30, 8] {
        last.push_back(minutes);
        if last.len() > 3 {
            last.pop_front();
        }
        println!("{:?}", last);
    }
}
