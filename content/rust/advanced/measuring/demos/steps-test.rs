fn steps_to_find(list: &[u32], want: u32) -> u32 {
    let mut steps = 0;
    for item in list {
        steps += 1;
        if *item == want {
            break;
        }
    }
    steps
}

fn main() {
    let list: Vec<u32> = (0..100).collect();
    assert_eq!(steps_to_find(&list, 0), 1);
    assert_eq!(steps_to_find(&list, 99), 100);
    assert_eq!(steps_to_find(&list, 500), 100);
    println!("all step counts are as expected");
}
