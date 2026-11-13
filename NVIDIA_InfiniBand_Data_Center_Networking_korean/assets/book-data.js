window.BOOK_DATA = {
  title: '엔비디아 인피니밴드 데이터 센터 네트워킹',
  author: '최형광',
  subtitle: '현장 엔지니어를 위한 설치부터 운영, 트러블슈팅, RDMA/OpenMPI/NCCL/SHARP, XDR 그리고 블랙웰(NVLSM)까지',
  parts: [
    { id: 'part-1', number: 1, title: '엔비디아 인피니밴드 네트워킹 기술편', image: 'assets/part-1.webp', pdfPage: 8,
      chapters: [
        { title: '인피니밴드 설치', sections: [
          ['인피니밴드 하드웨어 설치', 18],
          ['인피니밴드 소프트웨어 설치', 32],
          ['인피니밴드 클러스터 셀프 구축 시 참고 사항', 49]
        ] },
        { title: 'Subnet Manager(SM)', sections: [
          ['Subnet Manager(SM)가 뭐예요?', 56],
          ['SM을 구성하는 주요 항목', 59],
          ['OpenSM 동작시켜 보자~!!', 74],
          ['알고 보면 도움되는 OpenSM 운용 팁~!!', 86]
        ] },
        { title: 'IPoIB(IP Over InfiniBand)', sections: [
          ['TCP/IP 네트워킹과 IB 네트워킹과의 경계 그리고 그 사이', 106],
          ['인피니밴드에는 두 가지 종류의 MTU가 있어요 - ‘IB Link Layer MTU vs IPoIB MTU’', 114],
          ['IPoIB Broadcasting Domain & ARP resolution', 118],
          ['IPoIB 이것저것', 125]
        ] },
        { title: 'Pkey(Partition Key)', sections: [
          ['Pkey 주요 원칙과 구성 요소', 130],
          ['Pkey Lab test 1. ‘multiple Pkeys’ in PF', 132],
          ['Pkey Lab test 2. ‘sub-interface’ in PF', 139],
          ['Pkey Lab test 3. ‘Bad P_Key’ 로그 메시지 발생 의미', 143]
        ] },
        { title: '인피니밴드 멀티캐스트(InfiniBand Multicast)', sections: [
          ['IB 멀티캐스트 너~무 어렵고, 너~무 헷갈린다', 152],
          ['IB 멀티캐스트 동작 원리를 이해하기 위한 랩 테스트', 159],
          ['IB 멀티캐스트 랩 테스트-‘mckey’ & ‘iperf’', 167]
        ] },
        { title: 'Routing-Engine', sections: [
          ['라우팅 엔진(Routing-Engine) - 네트워크 길 찾는데 엔진이 필요해?', 182],
          ['인피니밴드 네트워크에는 어떤 형태의 토폴로지가 사용될 수 있을까요?', 183],
          ['‘MINHOP’ Routing-Engine', 184],
          ['‘UPDN’ Routing-Engine', 186],
          ['‘FTREE’ Routing-Engine', 190],
          ['라우팅 엔진 설정 시 도움이 되는 유용한 팁 공유~!!', 194]
        ] },
        { title: 'IB Credit Loop', sections: [
          ['인피니밴드 네트워킹을 동작시키려면 신용(=‘Credit’)이 필요하다고요?', 198],
          ['IB Credit Loop 그 원리를 알아봅니다', 202],
          ['ibsim을 사용하여 Credit Loop 재현 & 검증', 208]
        ] },
        { title: 'IB QOS', sections: [
          ['IB QOS Overview', 220],
          ['SL(Service level)', 221],
          ['VL(Virtual Lane)', 225]
        ] },
        { title: 'Advanced Routing', sections: [
          ['실드(SHIELD) - 링크 장애는 내가 실드 쳐주겠어~!!', 232],
          ['포트 트래픽 부하 분산 기술(ECMP)', 236],
          ['안정적인 네트워크 운영을 위해 권장되는 ‘Advanced Routing’ 구성 설정', 247]
        ] },
        { title: 'IB Troubleshooting', sections: [
          ['IB 호스트/HCA 문제 발생 시, 분석을 위해 무엇을 수집해야 되나요?', 254],
          ['IB 스위치 장애 시 무엇을 수집해야 되나요?', 256],
          ['IB 패브릭 전체적인 상태 정보 확인 - ‘ibdiagnet’', 267],
          ['IB 링크 퀄리티를 알고 싶으면 BER(Bit Error Rate)을 알아야 합니다', 274],
          ['IB 트러블슈팅 노하우를 전부 공개합니다… 짜잔~!!', 282]
        ] }
      ]
    },
    { id: 'part-2', number: 2, title: '엔비디아 인피니밴드 네트워킹 활용편', image: 'assets/part-2.webp', pdfPage: 151,
      chapters: [
        { title: 'UFM(Unified Fabric Management)', sections: [
          ['UFM(Unified Fabric Manager) - ‘드디어 다루게 됩니다… 두~둥’', 304],
          ['내가 직접 UFM 설치해 보기… 할 수 있다~!!', 311],
          ['UFM Web GUI 잘 이해하기', 324],
          ['UFM HA(High Availability) 구성 시 고려해야 되는 사항', 337],
          ['UFM 이모저모', 346]
        ] },
        { title: 'InfiniBand SR-IOV', sections: [
          ['InfiniBand SR-IOV 설치해 보겠습니다', 358],
          ['SR-IOV performance test', 372],
          ['SR-IOV/VF 트러블슈팅 시에 도움되는 명령어 리스트와 확인 사항들', 378]
        ] },
        { title: 'RDMA(Remote Direct Memory Access)', sections: [
          ['RDMA(Remote Direct Memory Access) 배경지식', 382],
          ['RDMA의 치명적인 약점을 공개합니다 - 세션 연결 및 관리', 385],
          ['RDMA 주요 용어에 대해 간략 설명', 389],
          ['RDMA Operation 동작 방식', 394],
          ['RDMA Perftest 속도 측정', 397],
          ['RDMA Perftest 속도 저하 발생~!! 무엇을 확인해야 되나요?', 409],
          ['RDMA Perftest 측정값에 대한 오해', 415]
        ] },
        { title: 'GPU Direct RDMA Performance Test', sections: [
          ['GPU Direct 기술 변화', 418],
          ['GPU Direct RDMA 기술의 진화', 420],
          ['GDR(GPU Direct RDMA) Perftest는 왜 필요한가요?', 421],
          ['니클(‘NCCL’) 이야기', 423],
          ['GDR(GPU Direct RDMA) Perftest를 해 보겠습니다', 433]
        ] },
        { title: 'OpenMPI', sections: [
          ['흔하고 흔한 프로세스(Process)에 대한 이야기', 442],
          ['재미없지만 반드시 알아야 되는 MPI 이론', 444],
          ['OpenMPI 완전 정복… 할 수 있다~!!', 452],
          ['MPI 벤치마크 테스트를 해 보겠습니다', 485]
        ] },
        { title: 'SHARP(Scalable Hierarchical Aggregation and Reduction Protocol)', sections: [
          ['SHARP 꼭 써야 되는 건가요?', 492],
          ['SHARP 배경지식 - ‘TREE, Static vs Dynamic 모드, LLT vs SAT’', 497],
          ['SHARP를 구성하는 주요 컴포넌트와 동작 방식 설명', 501],
          ['SHARP 설치 및 설정 - ‘OFED, UFM 그리고 HPC-X’', 505],
          ['SHARP 주요 실행 파라미터 및 실행 예제', 519]
        ] }
      ]
    },
    { id: 'part-3', number: 3, title: '엔비디아 인피니밴드 데이터 센터 네트워킹 기술의 발전(XDR/블랙웰(NVLSM))', image: 'assets/part-3.webp', pdfPage: 262,
      chapters: [
        { title: '인피니밴드 네트워킹 기술의 발전(블랙웰/NVLSM)', sections: [
          ['IB 기술의 변화 그리고 블랙웰', 528],
          ['블랙웰(GB200 NVL72)에 대해 조금 더 자세히 알아보기', 531]
        ] },
        { title: '인피니밴드 XDR GENERATION', sections: [
          ['XDR(800G)에서 새롭게 등장한 기술 - ‘Multi-Plane, Aport, FNM’', 568],
          ['XDR 스위치 기술', 573],
          ['XDR HCA 기술', 578],
          ['UFM 3.5 Generation 제품을 소개합니다 - XDR 네트워킹 지원', 583],
          ['새로운 XDR 스위치 운영체제 등장 - ‘NVOS(NVIDIA Operating System)’', 586]
        ] }
      ]
    }
  ]
};
