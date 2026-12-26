use std::collections::HashSet;

fn main() {
    let numbers: Vec<u32> = (0..2000).map(|n| n * 3).collect();
    let mut list_steps = 0;
    let mut found_in_list = 0;
    for wanted in [3, 5997, 6, 5999] {
        for item in &numbers {
            list_steps += 1;
            if *item == wanted {
                found_in_list += 1;
                break;
            }
        }
    }
    let set: HashSet<u32> = numbers.iter().copied().collect();
    let found_in_set = [3, 5997, 6, 5999].iter().filter(|n| set.contains(n)).count();
    println!("list: found {} with {} steps", found_in_list, list_steps);
    println!("set: found {} with 4 lookups", found_in_set);
}
