fn linear_steps(list: &[u32], target: u32) -> usize {
    let mut steps = 0;
    for item in list {
        steps += 1;
        if *item == target {
            break;
        }
    }
    steps
}

fn binary_steps(list: &[u32], target: u32) -> usize {
    let mut low = 0;
    let mut high = list.len();
    let mut steps = 0;
    while low < high {
        let middle = (low + high) / 2;
        steps += 1;
        if list[middle] == target {
            break;
        } else if list[middle] < target {
            low = middle + 1;
        } else {
            high = middle;
        }
    }
    steps
}

fn main() {
    let bookings: Vec<u32> = (1..=1000).collect();
    println!("linear: {} steps", linear_steps(&bookings, 1001));
    println!("binary: {} steps", binary_steps(&bookings, 1001));
}
