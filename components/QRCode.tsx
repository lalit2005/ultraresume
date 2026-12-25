import {
  Box,
  Button,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
} from '@chakra-ui/react';
import QRCodeStyling from '@solana/qr-code-styling';
import { useEffect, useRef, useState } from 'react';
import { HiOutlineChevronDown } from 'react-icons/hi';
import { getBaseUrl } from '@/lib/base-url';

const extensions = ['png', 'jpeg', 'webp'] as const;

const QRCode = ({ image, path }: { image?: string | null; path: string }) => {
  const container = useRef<HTMLDivElement>(null);
  const qrCode = useRef<QRCodeStyling | null>(null);
  const [fileExt, setFileExt] = useState<(typeof extensions)[number]>('png');

  useEffect(() => {
    const element = container.current;
    qrCode.current = new QRCodeStyling({
      width: 300,
      height: 300,
      data: `${getBaseUrl()}${path}`,
      image: image || undefined,
      dotsOptions: { color: 'black', type: 'rounded' },
      imageOptions: { crossOrigin: 'anonymous', margin: 20 },
    });
    qrCode.current.append(element!);
    return () => element?.replaceChildren();
  }, [image, path]);

  return (
    <Box>
      <Box ref={container} mb='5' mt='24' />
      <Menu>
        <MenuButton
          as={Button}
          rightIcon={<HiOutlineChevronDown />}
          size='sm'
          bgColor='twitter.500'
          color='white'>
          {fileExt}
        </MenuButton>
        <MenuList p='3'>
          {extensions.map((ext) => (
            <MenuItem key={ext} onClick={() => setFileExt(ext)}>
              {ext.toUpperCase()}
            </MenuItem>
          ))}
        </MenuList>
      </Menu>
      <Button
        onClick={() => qrCode.current?.download({ extension: fileExt })}
        _hover={{ bgColor: 'white', color: 'black' }}
        bgColor='black'
        color='white'
        border='1px'
        borderColor='black'
        size='sm'
        ml='3'>
        Download
      </Button>
    </Box>
  );
};

export default QRCode;
