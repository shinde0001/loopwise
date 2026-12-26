fn linear(list: &[u32], want: u32) -> u32 {
    let mut steps = 0;
    for item in list {
        steps += 1;
        if *item == want {
            break;
        }
    }
    steps
}

fn binary(list: &[u32], want: u32) -> u32 {
    let mut low = 0;
    let mut high = list.len();
    let mut steps = 0;
    while low < high {
        steps += 1;
        let mid = (low + high) / 2;
        if list[mid] == want {
            break;
        }
        if list[mid] < want {
            low = mid + 1;
        } else {
            high = mid;
        }
    }
    steps
}

fn main() {
    let mut bookings: Vec<u32> = Vec::new();
    for i in 0..1000 {
        bookings.push(i * 3);
    }
    for want in [0, 1500, 2997, 5] {
        println!("{}: linear {}, binary {}", want, linear(&bookings, want), binary(&bookings, want));
    }
}
