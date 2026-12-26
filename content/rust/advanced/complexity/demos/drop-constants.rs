fn three_passes(list: &[u32]) -> (usize, u32) {
    let mut steps = 0;
    let mut sum = 0;
    for item in list {
        sum += item;
        steps += 1;
    }
    let mut highest = 0;
    for item in list {
        if *item > highest {
            highest = *item;
        }
        steps += 1;
    }
    let mut lowest = u32::MAX;
    for item in list {
        if *item < lowest {
            lowest = *item;
        }
        steps += 1;
    }
    (steps, sum + highest + lowest)
}

fn main() {
    for n in [100, 200, 400] {
        let list: Vec<u32> = (1..=n).collect();
        let (steps, _) = three_passes(&list);
        println!("n = {}: {} steps, {} per item", n, steps, steps as u32 / n);
    }
}
