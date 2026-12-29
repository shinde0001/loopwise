use std::io::Read;

const MOST_QUEUE: f32 = 12.0;

// True only if the queue is from 0 to MOST_QUEUE, both included.
fn may_plan(queue: f32) -> bool {
    queue >= 0.0 && queue <= MOST_QUEUE
}

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let queue: f32 = text.trim().parse().unwrap();
    if may_plan(queue) {
        println!("plan {}", queue);
    } else {
        println!("a person decides");
    }
}
