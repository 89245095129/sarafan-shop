from django.core.management.base import BaseCommand

class Command(BaseCommand):
    help = 'Выводит n первых элементов последовательности 1223334444...'

    def add_arguments(self, parser):
        parser.add_argument('n', type=int, help='Количество элементов для вывода')

    def handle(self, *args, **options):
        n = options['n']
        sequence = []
        
        for i in range(1, n + 1):
            sequence.extend([i] * i)
            if len(sequence) >= n:
                sequence = sequence[:n]
                break
        
        result = ''.join(map(str, sequence))
        self.stdout.write(self.style.SUCCESS(f'Последовательность: {result}'))
